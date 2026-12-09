/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {

    let wordLen = 0;

    for (let i=s.length-1; i>=0; i--){
        if(s[i] != " "){
            wordLen++;
        }
        else if(wordLen > 0){
            break;
        }
    }
    return  wordLen;
};