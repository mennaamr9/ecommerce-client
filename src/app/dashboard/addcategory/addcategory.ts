import { Component, OnInit } from '@angular/core';
import { Category } from '../../core/services/category';
import { ICategory } from '../../core/models/category.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-addcategory',
  imports: [ReactiveFormsModule],
  templateUrl: './addcategory.html',
  styleUrl: './addcategory.css',
})
export class Addcategory implements OnInit {

  constructor(private _categorySevices:Category,
             private _subcategoryService:Category
  ){}

  categories!:ICategory[];
  

  addCategoryForm :FormGroup = new FormGroup({
    name :new FormControl(''),
  });

  addSubCategoryForm :FormGroup = new FormGroup({
    name :new FormControl(''),
    category: new FormControl(''),
  });

  ngOnInit(): void {
    this._categorySevices.getAllcategories().subscribe({
      next:(res)=>{
        this.categories = res.data;
      },
      error:(err)=>{
        console.log(err)
      }
    });
  }

   AddCategory(){
      console.log(this.addCategoryForm.value);
      this._categorySevices.createCategory(this.addCategoryForm.value).subscribe({
         next:(data) =>{
         console.log(data);
        },
        error:(err)=>{
          console.log(err);
        }       
      });     
   }

   AddSubCategory(){
      console.log(this.addSubCategoryForm.value);
      this._subcategoryService.createSubCategory(this.addSubCategoryForm.value).subscribe({
         next:(data) =>{
         console.log(data);
        },
        error:(err)=>{
          console.log(err);
        }       
      });     
   }

}
