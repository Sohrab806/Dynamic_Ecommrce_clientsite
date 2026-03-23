 if(image){
        const formData=new FormData()
        formData.append("image",image)

        try{
             const imgbbresponce= await fetch("https://api.imgbb.com/1/upload?key=f9356869104abe017b408d47869a8755",
                {
                    method:'POST',
                    body:formData
                }
             )

             const imgbbData=await imgbbresponce.json()
             if(imgbbData.success){
                imgUrl=imgbbData.data.url
                console.log('img',imgUrl)
             }else{
                alert('image upload failed')
                return
             }

        }catch(e){
           console.log(e)
           alert('image upload failed')
        }
    }