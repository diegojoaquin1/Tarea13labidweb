function dupli(arr){
    return new Set(arr).size !== arr.length;
}
console.log(dupli([1,2,3]));
console.log(dupli([1,2,2]));
