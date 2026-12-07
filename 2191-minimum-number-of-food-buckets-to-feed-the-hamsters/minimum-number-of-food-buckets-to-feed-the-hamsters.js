/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
     let arr = hamsters.split('')
    let count = 0
    for(let i=0;i<arr.length;i++){
        if(arr[i]==='H'){
            if(i>0 && arr[i-1]==="B"){
                continue
            }
            if(i+1<arr.length && arr[i+1]==='.'){
                arr[i+1]="B"
                count++
            }else if(i > 0 && arr[i - 1] === '.'){
                arr[i - 1] = 'B';
                count++
            }else{
                return -1
            }
        }
    }
    return count
};