//palindrome

//declare a string
//check in loop if the reverse is same
//if same print"yes"
//if not print"no"

let str="ayush";
let palindrome=true;
for (let i = 0; i < str.length; i++) 
{
    if (str[i] !== str[str.length - 1 - i]) 
    {
        palindrome = false;
        break;
    }
}
if(palindrome)
{
    console.log("yes it is palindrome")
}
else
{
    console.log("no not palindrome")
}