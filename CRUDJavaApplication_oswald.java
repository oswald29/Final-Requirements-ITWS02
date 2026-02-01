import java.util.ArrayList;
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        String tittle = ""; 
        Scanner tit = new Scanner(System.in);
        
        String author = ""; 
        Scanner aut = new Scanner(System.in);
        
        String price = ""; 
        Scanner pri = new Scanner(System.in);
        
    do{System.out.println("Online Librabry");
    System.out.println("1.Add a book");
    System.out.println("2.Read a book");
    System.out.println("3.Edit a book");
    System.out.println("4.Delete a book");
    System.out.println("5.Exit");
        
    Scanner option = new Scanner(System.in);
    System.out.print("Select an option:");
    int choice = option.nextInt();
    
    System.out.println("");
    System.out.println("");
            
    if (choice == 1){
        System.out.print("Add a title: ");
        tittle = tit.nextLine();
        
        System.out.print("Add a author: ");
        author = aut.nextLine();
        
        System.out.print("Add a price: ");
        price = pri.nextLine();
        }    
        
        System.out.println("");
        System.out.println("");
        
    if (choice == 2){
        System.out.println("---Book 1---");
        System.out.println("Tittle    : " + tittle);
        System.out.println("Written by: " + author);
        System.out.println("price     : " + price);
        }
        
    if (choice == 3){
        System.out.print("Add a new tittle: ");
        tittle = tit.nextLine();
        
        System.out.print("Add a new author: ");
        author = aut.nextLine();
        
        System.out.print("Add a new price: ");
        price = pri.nextLine();
        }
    
    if (choice == 4) {
        tittle = "";
        author = "";
        price = "";
        System.out.println("Book deleted successfully.");
        }
        
    if (choice == 5) {
        System.out.println("Goodbye!");
        return;
        }
        
    System.out.println("");
    }while(true);
    
    
    
    }
    
}