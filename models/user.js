const mongoose=require('mongoose');

const bcrypt=require('bcrypt');
//model schema 
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        require:true
    },
    email:{
        type:String 
    },
    mobile:{
        type:String
    },
    address:{
        type:String
    },
    aadharCardNumber:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['admin','voter'],
        default:'voter'
    },
    isVoted:{
        type:Boolean,
        default:false
    }
  
});

userSchema.pre('save',async function(){
   try{
    if(!this.isModified('password')){
        return 
    }
    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(this.password,salt);
    this.password=hashedPassword;
    }catch(err){
        throw err;
    }
});

userSchema.methods.comparePassword=async function(candidatePassword){
    try{
        return await bcrypt.compare(candidatePassword,this.password);
    }catch(err){
        throw err;
    }
};

const User = mongoose.model('User', userSchema);
module.exports=User;
