
function upDate(previewPic) {
    
    console.log("Sự kiện upDate đã kích hoạt!");
    
    
    console.log("Alt text: " + previewPic.alt);
    console.log("Source URL: " + previewPic.src);

  
    var imageDiv = document.getElementById("image");
    imageDiv.innerHTML = previewPic.alt;

    
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}


function unDo() {
    
    var imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('')";

    
    imageDiv.innerHTML = "Di chuột qua hình ảnh bên dưới để hiển thị tại đây.";
    
    console.log("Sự kiện unDo đã kích hoạt - Đã khôi phục trạng thái cũ.");
}