let contry={
    canada : ["Toronto" , "Vancouver" , "Montreal" , "Ottawa"],
    amrika : ["New York City" , "Los Angeles" , "Chicago" , "Houston"] ,
    soed : ["Stockholm" , "Gothenburg" , "Gothenburg" , "Uppsala"] ,
    germani : ["Berlin" , "Munich" , "Frankfurt" , "Hamburg"] ,
    india : ["Mumbai" , "Delhi" , "Bengaluru" , "Chennai"] ,
    england : ["London" , "Manchester" , "Birmingham" , "Liverpool"  , "Liverpool" , "Liverpool" , "Liverpool" , "Liverpool" ] ,
}
const $=document
let getContry = $.querySelector('#selectbox1')
let selectbox2 = $.querySelector('#selectbox2')
let valueGetContry = "canada" ;
let customContry ;
let createOpt;
let valueOpt;
// console.log(valueGetContry);
getContry.addEventListener("change",()=>{
    selectbox2.innerHTML=''
    valueGetContry = getContry.value
    customContry = contry[valueGetContry]
    
    for (const item in customContry) {
        
    valueOpt = customContry[item]
    createOpt = $.createElement("option")
    createOpt.innerHTML = valueOpt
    selectbox2.appendChild(createOpt)
    console.log(createOpt);
    
      
        
        
    }
    
    console.log(typeof customContry);

})