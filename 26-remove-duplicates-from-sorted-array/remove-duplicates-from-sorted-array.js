/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let temp = 0; // keep track of position(index) for next unique element

    for(let i=0; i<nums.length; i++){
        if(nums[i+1]>nums[i]){
            nums[temp+1]= nums[i+1];
            temp++;
        }
    }

    return temp+1;
};