let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let creat = document.getElementById('creat');
let mood = 'create';
let now;

// get total
function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    }
    else {
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }
}

// create product
//save localstorage 
let dataPro;
if (localStorage.product != null) {
    dataPro = JSON.parse(localStorage.product)
}
else {
    dataPro = [];
}
creat.onclick = function () {

    let newpro = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),

    }
    if(title.value !=''&&price.value !=''&&category.value !=''&& newpro.count < 100){
         if (mood === 'create') {
        if (newpro.count > 1) {
            for (let i = 0; i < newpro.count; i++) {
                dataPro.push(newpro);
            }
        } else {
            dataPro.push(newpro);
        }
        localStorage.setItem('product', JSON.stringify(dataPro))
    } else {
        dataPro[now] = newpro;
        mood = 'create';
        creat.innerHTML = 'Create';
        count.style.display = 'block';
    }

    }
   



    
    
    clearData()

    showData()
    
}








//clear inputs
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    count.value = '';
    category.value = '';
    total.innerHTML = '';
    getTotal()
}



// read
function showData() {
    // getTotal()
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += `<tr>
                        <td class="p-1">${i+1}</td>
                        <td class="p-1">${dataPro[i].title}</td>
                        <td class="p-1">${dataPro[i].price}</td>
                        <td class="p-1">${dataPro[i].taxes}</td>
                        <td class="p-1">${dataPro[i].ads}</td>
                        <td class="p-1">${dataPro[i].discount}</td>
                        <td class="p-1">${dataPro[i].total}</td>
                        <td class="p-1">${dataPro[i].category}</td>
                        <td class="p-1"> <button onclick="updateData(${i})" class="w-full h-[30%] border-0 bg-violet-900 hover:bg-violet-950 transition duration-200 cursor-pointer rounded-full" id="update">update</button></td>
                        <td class="p-1"> <button onclick="deleteData(  ${i})" class="w-full h-[30%] border-0 bg-violet-900 hover:bg-violet-950 transition duration-200 cursor-pointer rounded-full" id="delete">delete</button></td>
                        </tr>`;

    }
    document.getElementById('tbody').innerHTML = table;
    let btnDelete = document.getElementById('deleteAll')
    if (dataPro.length > 0) {
        btnDelete.innerHTML = `
    <button onclick="deleteAll()" class=" w-full p-1 my-1.5 border-0 bg-violet-900 hover:bg-violet-950 transition duration-200 cursor-pointer rounded-full  "  >delete All (${dataPro.length})</button>
    `
    } else {
        btnDelete.innerHTML = '';
    }
}
showData()

//delete
function deleteData(i) {
    dataPro.splice(i, 1);
    localStorage.product = JSON.stringify(dataPro)
    showData()
}
function deleteAll() {
    localStorage.clear()
    dataPro.splice(0)
    showData()
}



// count

// update
function updateData(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    category.value = dataPro[i].category;
    getTotal()
    count.style.display = 'none';
    creat.innerHTML = 'update';
    mood = 'update';
    now = i;
    scroll({
        top: 0, behavior: 'smooth',
    })





}






// search

let searchMood = 'title';
function getSearchMood(id) {
    let search = document.getElementById('search');
    if (id == 'searchtitle') {
        searchMood = 'title';
        
    } else {
        searchMood = 'category';
        
    }
    search.placeholder = 'Search by '+ searchMood;
    search.focus()
    search.value = '';
    showData()

}

function searchData(value) {
    let table = '';
    for (
            let i = 0; i < dataPro.length; i++){
    if (searchMood == 'title') {

        
            if (dataPro[i].title.includes(value.toLowerCase())) {
                table += `<tr>
                        <td class="p-1">${i}</td>
                        <td class="p-1">${dataPro[i].title}</td>
                        <td class="p-1">${dataPro[i].price}</td>
                        <td class="p-1">${dataPro[i].taxes}</td>
                        <td class="p-1">${dataPro[i].ads}</td>
                        <td class="p-1">${dataPro[i].discount}</td>
                        <td class="p-1">${dataPro[i].total}</td>
                        <td class="p-1">${dataPro[i].category}</td>
                        <td class="p-1"> <button onclick="updateData(${i})" class="w-full h-[30%] border-0 bg-violet-900 hover:bg-violet-950 transition duration-200 cursor-pointer rounded-full" id="update">update</button></td>
                        <td class="p-1"> <button onclick="deleteData(  ${i})" class="w-full h-[30%] border-0 bg-violet-900 hover:bg-violet-950 transition duration-200 cursor-pointer rounded-full" id="delete">delete</button></td>
                        </tr>`;
            }

    }


    else {
        
            if (dataPro[i].category.includes(value.toLowerCase())) {
                table += `<tr>
                        <td class="p-1">${i}</td>
                        <td class="p-1">${dataPro[i].title}</td>
                        <td class="p-1">${dataPro[i].price}</td>
                        <td class="p-1">${dataPro[i].taxes}</td>
                        <td class="p-1">${dataPro[i].ads}</td>
                        <td class="p-1">${dataPro[i].discount}</td>
                        <td class="p-1">${dataPro[i].total}</td>
                        <td class="p-1">${dataPro[i].category}</td>
                        <td class="p-1"> <button onclick="updateData(${i})" class="w-full h-[30%] border-0 bg-violet-900 hover:bg-violet-950 transition duration-200 cursor-pointer rounded-full" id="update">update</button></td>
                        <td class="p-1"> <button onclick="deleteData(  ${i})" class="w-full h-[30%] border-0 bg-violet-900 hover:bg-violet-950 transition duration-200 cursor-pointer rounded-full" id="delete">delete</button></td>
                        </tr>`;
            }
    }
    }
    document.getElementById('tbody').innerHTML = table;
}

// clean data