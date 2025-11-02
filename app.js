// const form = document.querySelector("#book-form")

// function addBook(kitab){
// const tbody = document.getElementById("book-list")
// let tr = document.createElement('tr')//<tr></tr>
// tr.innerHTML = `
// <td>${kitab.title}</td>
// <td>${kitab.author}</td>
// <td>${kitab.isbn}</td>
// <td><a href="#" class="btn btn-danger float-right delete">X</a></td>
// `
// tbody.appendChild(tr)
// showAlert("success","Book Added Successfully")
// }



// function clearAllFields(){
//     document.querySelector("#title").value = ""
//     document.querySelector("#author").value = ""
//     document.querySelector("#isbn").value = ""
// }

// function showAlert(className,msg){
//     const div = document.createElement("div")//<div></div>
//     div.className = alert alert-${className}
//     div.appendChild(document.createTextNode(msg))
//     const container = document.querySelector(".container")
//     const form = document.querySelector("#book-form")
//     container.insertBefore(div,form)    
//     setTimeout(()=>{
//         document.querySelector(".alert").remove()
//     },2000)
// }


// form.addEventListener("submit",(e)=>{
//     e.preventDefault()
//     let title = document.querySelector("#title").value
//     let author = document.querySelector("#author").value
//     let isbn = document.querySelector("#isbn").value
//     if(title == ""  isbn == ""){
//         showAlert("danger","Please Add all the Fields")
//         return;
//     }
//     const book = {title,author,isbn}
//     addBook(book)
//     clearAllFields()
// })