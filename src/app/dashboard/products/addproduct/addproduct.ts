import { Component, OnInit } from '@angular/core';
import { Product } from '../../../core/services/product';
import { AuthService } from '../../../core/services/auth.service';
import { FormControl, FormGroup,ReactiveFormsModule } from '@angular/forms';
import { Category } from '../../../core/services/category';
import { ICategory, ISubCategory } from '../../../core/models/category.model';


@Component({
  selector: 'app-addproduct',
  imports: [ReactiveFormsModule],
  templateUrl: './addproduct.html',
  styleUrls: ['./addproduct.css'],
})
export class Addproduct implements OnInit{

constructor(
    private _productService: Product,
    private _categoryService: Category,
    private _authservice: AuthService
  ) {}

  categories!: ICategory[];
  subcategories!: ISubCategory[];
  filteredSubcategories!: ISubCategory[];

  selectedImage!: File | null;

  addProductForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    price: new FormControl(''),
    stock: new FormControl(''),
    desc: new FormControl(''),
    category: new FormControl(''),
    subCategory: new FormControl(''),
  });

  ngOnInit(): void {
    // Fetch all categories
    this._categoryService.getAllcategories().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
      error: (err) => {
        console.log(err);
      }
    });

    // Fetch all subcategories
    this._categoryService.getAllSubCategories().subscribe({
      next: (res) => {
        this.subcategories = res.data;
      },
      error: (err) => console.log(err)
    });

    // Filter subcategories based on category selection
    this.addProductForm.get('category')?.valueChanges.subscribe((categoryId) => {
      this.filteredSubcategories = this.subcategories.filter(
        (sub) => sub.category._id === categoryId
      );
    });
  }

  // Handle image upload
  onImageSelected(event: any) {
    this.selectedImage = event.target.files[0];
  }

  // Submit product
  AddProduct() {
    const formData = new FormData();

    formData.append('name', this.addProductForm.get('name')?.value);
    formData.append('price', this.addProductForm.get('price')?.value);
    formData.append('stock', this.addProductForm.get('stock')?.value);
    formData.append('desc', this.addProductForm.get('desc')?.value);
    formData.append('category', this.addProductForm.get('category')?.value);
    formData.append('subCategory', this.addProductForm.get('subCategory')?.value);

    if (this.selectedImage) {
      formData.append('Image', this.selectedImage);
    }

    this._productService.createProduct(formData).subscribe({
      next: (data) => {
        console.log('Product Added Successfully', data);
      },
      error: (err) => {
        console.log('Error adding product', err);
      },
    });
  }


//    constructor(
//     private _productService: Product,
//     private _categoryService :Category,
//     private _authservice: AuthService 
//     ) {}

//     categories!:ICategory[] ;
//     subcategories!:ISubCategory[];
//     filteredSubcategories!: ISubCategory[] ;

  
//   addProductForm: FormGroup = new FormGroup({
//     name: new FormControl(''),
//     price: new FormControl(''),
//     stock: new FormControl(''),
//     desc: new FormControl(''),
//     Image: new FormControl(''),
//     category: new FormControl(''),
//     subcategory: new FormControl(''),
//   });

//   ngOnInit(): void {
//     this._categoryService.getAllcategories().subscribe({
//       next:(res)=>{
//         this.categories = res.data;
//       },
//       error:(err)=>{
//         console.log(err)
//       }
//     });

//     this._categoryService.getAllSubCategories().subscribe({
//       next:(res)=>{
//         this.subcategories = res.data
//       }
//     });


//      this.addProductForm.get('category')?.valueChanges.subscribe(categoryId => {
//       this.filteredSubcategories = this.subcategories.filter(
//         sub => sub.category._id === categoryId
//       );
//     });
//   };

//  onImageSelected(event: any) {
//   const file = event.target.files[0];
//   const reader = new FileReader();
//   reader.onload = () => {
//     this.addProductForm.patchValue({ Image: reader.result });
//   };
//   reader.readAsDataURL(file);
// }


//   AddProduct() {
//     const formData = new FormData();
//     // formData.append('Image', this.selectedFile);
//     console.log(this.addProductForm.value);
//     this._productService.createProduct(this.addProductForm.value).subscribe({
//       next: (data) => {
//         // console.log(data);
//       },
//       error: (err) => {
//         // console.log(err);
//       },
//     });
//   }
}
