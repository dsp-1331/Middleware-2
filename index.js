const express= require("express");
const app= express();
const port= 8080;



//require the coustomEroor class
const CustomError= require("./customError");

//------------Random Middlewares --------------------
//Middlewares 1
// app.use((req,res)=>{
//     console.log("This is middleware run for all");
//     console.log(req.query);
//     let{name}= req.query;
//     console.log(name);
//     // res.send("Middleware is finished");
// });

// app.use((req,res,next)=>{
//     console.log("Im 1st middleware");
//     console.log("Time: ", Date.now());
//     return next();
//      console.log("Im 34st middleware");
// })

// app.use((req,res,next)=>{
//     console.log("Im 2nd middleware");
//     return next();
//     console.log("Hello im last");
// });

//------------------Utility Middlewares -------------------------
// app.use((req,res,next)=>{
//     console.log( "Host: ",req.host,", Hostname: ", req.hostname,", IP: ", req.ip,", Ips: ", req.ips,", Method: ", req.method,", URL: ", req.originalUrl,", BaseUrl: ", req.baseUrl, ", Path: ", req.path,", Protocol: ", req.protocol);
//     next();
// });

//------ Creating Loggers using middleware

// app.use((req,res,next)=>{
//     console.log("This is Logger middlewares data: ");
//     console.log("Path: ",req.path);
//     console.log("HostName: ", req.hostname);
//     console.log("Method of request: ", req.method);
//     console.log("URL: ", req.originalUrl);
//     next();
// })

//Default middleware- run for all req
// app.use("/",(req,res,next)=>{
//     console.log("Its default middleware");
//     next();
// });


const defaultMiddleware=(req,res,next)=>{
    console.log("This is deafault middleware.");
    next();
}

// middleware for random route
app.use("/random",(req,res,next)=>{
    console.log("I am only run for random middleware!!!!");
    next();
});

//middleware for api- work when token matches
app.use("/api",(req,res,next)=>{
    let{pass}=req.query;
    if(pass=="giveaccess"){
        next();
    }
    else{
        res.send("Request Denied bcz you send wrong password");
    }
});
//Theory
//-----------------Passing Multiple middlewares
//Middlewares execute sequentially in the order they are provided. 
// passing middlware as a parameter in meth
//401- lacks valid authentication cretentials
const checkToken=(req,res,next)=>{
    console.log("CheckToken middleware executing!!!");
    let{token}= req.query;
    console.log(token);
    if(token==="giveaccess"){
        next();
    }else{
        if(token===undefined){
            res.status(401).send("Please enter the token");
        }
        else{
            res.status(401).send("You entered wrong Token ??");
   
            //throw error
            // throw new Error("You entered wrong Token ??");
        }
        
    }
}

//// learning about the error handling middlewares

//This is for checking the error of custom error handling middleware

app.use("/product",(req,res,next)=>{
    let{name}= req.query;
    if(name==="mobile" || name==="tv" || name==="fridge" || name==="oven"){
        console.log("Product is available!!!");
        next();
    }
    else{
        if(name===undefined){
            res.send("Please enter the product name...");
        }
        // throw new Error("Sorry , Product is not available");

        //calling new defined customError class to send the error
        throw new CustomError(400,"Sorry , Product is not available");
    }

});


//Routes
app.get("/",(req,res)=>{
    res.send(" Home");
});

app.get("/random",(req,res)=>{
    res.send("This is random");
});

app.get("/api",(req,res)=>{
    res.send("Hello Its API route");
});

//sending middleware as a comma seperated argument
app.get("/happy",checkToken,(req,res)=>{
    res.send("This is happy");
});

//sending middleware as an array
//sequential execution of multiple functions for tasks like logging,
//  authentication, or data processing before reaching the final route handler
const middlewares=[defaultMiddleware,checkToken];
app.get("/profile",middlewares,(req,res)=>{
    res.send("This is Welcome! You have access to your profile data.");
});

// learning about the error handling middlewares
app.get("/err",(req,res)=>{
    abcd=abcd;
});

//This is for checking the error of custom error handling middleware
app.get("/product",(req,res)=>{
    res.send("This is product page");
});

app.get("/admin",(req,res)=>{
    throw new CustomError(403,"Access to the admin page is forbidden.");
});

// Error Handling Middlewares
app.use((err,req,res,next)=>{
    console.log(err);
    console.log("----------error--------");
    // next(err);
    // res.send(err);
    let{status=500,msg="Some network error"}=err;
    res.status(status).send(msg);
});

// app.use((err,req,res,next)=>{
//     console.log("-----------Error 2---------");
//     next(err);
// });




//404 no page found middleware
app.use((req,res)=>{
    res.status(404).send("Page Not Found");
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});