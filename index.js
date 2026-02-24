function calculate(){
    let tip = document.getElementById("bill").value;
    let amount = document.getElementById("amount").value;
    let bill = Number((tip/100)*amount)+Number(amount);
    let  result1=document.getElementById("result");
    result1.append(bill);
}