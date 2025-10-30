function dupli(arr){
    return new Set(arr).size !== arr.length;
}
console.log(dupli([2,3,5,4,7,9])); //false
console.log(dupli([2,3,5,4,7,4])); //true
console.log(dupli([2,3,5,4,7,10])); //false
console.log(dupli([2,3,5,4,4])); //true
console.log(dupli([2,3,5,15])); //false 
