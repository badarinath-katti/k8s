package customer.orders;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import com.sap.cds.services.cds.CqnService;
import com.sap.cds.services.handler.EventHandler;
import com.sap.cds.services.handler.annotations.Before;
import com.sap.cds.services.handler.annotations.ServiceName;

import cds.gen.ordersservice.Orders;
import cds.gen.ordersservice.OrdersService_;

@Component
@ServiceName(OrdersService_.CDS_NAME)
public class OrderHandler implements EventHandler {

    private final RestClient restClient;

    public OrderHandler(@Value("${books.service.url}") String booksServiceUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(booksServiceUrl)
                .build();
    }

    @Before(event = CqnService.EVENT_CREATE, entity = "OrdersService.Orders")
    public void beforeCreate(Orders order) {
        Integer bookId = order.getBookID();
        Integer quantity = order.getQuantity();

        if (bookId == null || quantity == null || quantity <= 0) {
            throw new IllegalArgumentException("bookID and a positive quantity are required");
        }

        Map<String, Object> book = fetchBook(bookId);

        int stock = ((Number) book.get("stock")).intValue();
        if (stock < quantity) {
            throw new IllegalStateException(
                "Insufficient stock for book " + bookId + ": available=" + stock + ", requested=" + quantity);
        }

        BigDecimal price = new BigDecimal(book.get("price").toString());
        order.setTotalPrice(price.multiply(BigDecimal.valueOf(quantity)));

        if (order.getStatus() == null) {
            order.setStatus("open");
        }
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> fetchBook(Integer bookId) {
        try {
            Map<String, Object> response = restClient.get()
                    .uri("/odata/v4/BooksService/Books({0})", bookId)
                    .retrieve()
                    .body(Map.class);

            if (response == null) {
                throw new IllegalArgumentException("Book not found: " + bookId);
            }
            return response;
        } catch (RestClientException e) {
            throw new IllegalArgumentException("Book not found or books service unavailable: " + bookId, e);
        }
    }
}
