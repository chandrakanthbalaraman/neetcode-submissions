class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const evalStack = [];
        const operators = ["+", "-", "/", "*"];
        for(let token of tokens) {
            if(operators.includes(token)) {
                 const secondVal = evalStack.pop();
                const firstVal = evalStack.pop();
                let result = null;
                if (token === "+") {
                    result = firstVal + secondVal;
                } else if(token === "-") {
                    result = firstVal - secondVal;
                } else if(token === "/") {
                    result = parseInt(firstVal / secondVal);
                } else {
                    result = firstVal * secondVal;
                }
                evalStack.push(result);
            } else {
                evalStack.push(parseInt(token));
            }

        }
        return evalStack.pop();
    }
}
