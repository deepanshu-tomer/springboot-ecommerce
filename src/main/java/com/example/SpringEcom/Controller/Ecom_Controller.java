package com.example.SpringEcom.Controller;

import com.example.SpringEcom.Model.Product;
import com.example.SpringEcom.Service.Ecom_Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("api")
public class Ecom_Controller {
@Autowired
    Ecom_Service service;

// get all the products...
    @GetMapping("products")
    public List<Product> products(){
        return service.fetchProducts();
    }

    // add a new product to the server...
    @PostMapping("addproduct")
    public void addProduct(Product product){
        service.addProduct(product);
    }

    //search a product...
    @GetMapping("viewProduct/{keyword}")
    public ResponseEntity<List<Product>> viewProducts(@PathVariable("keyword") String keyword){
        List<Product> list=service.viewProducts(keyword);
        if(list.isEmpty()){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(service.viewProducts(keyword), HttpStatus.ACCEPTED);
    }

    //search a product by id...
    @GetMapping("product/{Id}")
    public ResponseEntity<Product> fetchProduct(@PathVariable("Id") int id){
        Product product =service.getProduct(id);
        if(product==null){
           return  new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

       return  new ResponseEntity<>(product,HttpStatus.OK);
    }

    //update a product...
    @PutMapping("updateProduct/{Id}")
    public ResponseEntity<Product> updateProduct(@PathVariable("Id") int id, @RequestBody Product product){
       Product obj=  service.updateProduct(id,product);
       if(obj==null){
           return new ResponseEntity<>(HttpStatus.NOT_FOUND);
       }
       return new ResponseEntity<>(obj,HttpStatus.OK);
    }

    //delete a product...
    @DeleteMapping("deleteProduct/{Id}")
    public ResponseEntity<Product> deleteProduct(@PathVariable("Id") int id){
        Product product =  service.deleteProduct(id);
        if(product!=null){
          return  new ResponseEntity<>(HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

}
