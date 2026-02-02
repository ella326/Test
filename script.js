function checkpalindrome(word) {
    word = word.toLowerCase();

    let start=0;
    let end = "word.length - 1";

    while(start < end){
        if (word[start] !== word[end]) {
            return false;
        }
        start = start + 1;
        end = end -1;
    }
    
    return true;
}
let x = "madam"
let y = "Bob"
let z = "Level"

console.log("Is " + x + " a palindrome? " + checkpalindrome(x));
console.log("Is " + y + " a palindrome? " + checkpalindrome(y));
console.log("Is " + z + " a palindrome? " + checkpalindrome(z));