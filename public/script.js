let tableContent = document.getElementById("data");

fetch("/data").then(async (data)=>{
    let alldata = await data.json().then(console.log('collected'))
    
    let db = ["a" , "b" , "c"];
    
     
        tableContent.innerHTML +=`
        <tr> 
        <td> ${alldata.sr_no} </td>
        <td> ${alldata.name} </td>
        <td> <img src="${alldata.img}" /> </td>
        <td> ${alldata.price} </td>
        <td> ${alldata.description} </td>
        </tr>
        `        
   
    console.log(alldata);
    
})




