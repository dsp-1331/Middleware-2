class CustomError extends Error{
    constructor(status, msg){
        //call to parent constructor
        super(); 
        this.status= status;
        this.msg= msg;
    }
}

module.exports=CustomError;