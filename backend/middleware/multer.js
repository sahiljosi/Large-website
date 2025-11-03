const multer =   require("multer")

const  path =  require("path")   //path module use for path location inbuild 


const storage =  multer.diskStorage({   //come for multer  diskstorage
    destination: function(req,file,cb){ //whare on save 
        cb(null,path.join(__dirname,"../public/uploads"))   //uploads inside images

    },
    filename : function(req,file,cb){
       cb(null,Date.now()+"-"+file.originalname)      //cb callback date .now->not conjug 

    }

})    

const uploads =  multer({
    storage:storage,
    limits:{fileSize:1024*1024*5}   //image mb filesize  limit se only 5 mb image upload
})
module.exports =uploads