function isPrime (n) {
let i=sqrt(n);
for(i=2;i<=n;i++){
    if(num % i == 0)
        return false
}
return true
}