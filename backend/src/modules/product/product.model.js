import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    description:{
        type:String,
    },
    quantity:{
        type:Number,
        required:true,
        min:0
    },
    categories:[{type:mongoose.Schema.Types.ObjectId,ref:'Category'}],
},{
    timestamps:true
})

export const Product = mongoose.model('Product', productSchema);
