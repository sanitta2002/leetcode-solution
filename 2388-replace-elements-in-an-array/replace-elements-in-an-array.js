/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    let map = new Map()
    for(let i=0;i<nums.length;i++){
        map.set(nums[i],i)
    }
    for(let [oldval,newval] of operations ){
         let index = map.get(oldval);
         nums[index] = newval
         map.delete(oldval);
        map.set(newval, index);
    }
    return nums
};