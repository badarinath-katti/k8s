using { com.sap.books as my } from '../db/schema';


service BooksService {
  entity Books as projection on my.Books;
}