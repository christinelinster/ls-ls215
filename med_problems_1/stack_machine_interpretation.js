
/*
## PROBLEM: STACK MACHINE INTERPRETATION
- Input: string of commands delimited by spaces
- Output: response to command - sometimes no output, sometimes printing register avlue

- Rules:
  - n: place value n in register
  - push: push register value onto stack, value remains in register
  - add: pop value from stack, add to register, store result in register
  - sub: pop value from stack, subtract from register, store result in register
  - mult: pop value from stack, multiply by register val, store result in register
  - div: pop value from stack, divide register val by popped stack val, store integer result in register
  - remainder: pop value from stack, divide register val by popped stack, store integer remainder in register
  - pop: remove topmost item from stack, place it in register
  - print: print register val

  - all operatiosn are integer operations
  - all valid, do not need to account for popping nonexistent val
  - won't contain unknown tokens
  - initialize stack and register values with [] and 0

## EXAMPLES & TEST CASES
minilang('PRINT');
// 0

minilang('5 PUSH 3 MULT PRINT');
// 15

minilang('5 PRINT PUSH 3 PRINT ADD PRINT');
// 5
// 3
// 8

minilang('5 PUSH POP PRINT');
// 5

minilang('3 PUSH 4 PUSH 5 PUSH PRINT ADD PRINT POP PRINT ADD PRINT');
// 5
// 10
// 4
// 7

minilang('3 PUSH PUSH 7 DIV MULT PRINT');
// 6

minilang('4 PUSH PUSH 7 REMAINDER MULT PRINT');
// 12

minilang('-3 PUSH 5 SUB PRINT');
// 8

minilang('6 PUSH');
// (nothing is printed because the `program` argument has no `PRINT` commands)

## DATA STRUCTURES
- array for stack
- variable for register val

## ALGORITHM
1. parse string into individual commands
2. set register val = 0 and stack = []
3. iterate through each command and execute on it

*/


function minilang(commands) {
  commands = commands.split(' ');
  let stack = [];
  let register = 0;

  for (let command of commands) {
    switch (command) {
      case "PUSH":
        stack.push(register)
        break;

      case "ADD":
        register += stack.pop()
        break;

      case "SUB":
        register -= stack.pop()
        break;

      case "MULT":
        register *= stack.pop()
        break;

      case "DIV":
        register = Math.floor(register / stack.pop())
        break;

      case "REMAINDER":
        register = register % stack.pop()
        break;

      case "POP":
        register = stack.pop()
        break;

      case "PRINT":
        console.log(register);
        break;

      default:
        register = Number(command)
        break;
    }
  }

}

minilang('PRINT');
// 0

minilang('5 PUSH 3 MULT PRINT');
// 15

minilang('5 PRINT PUSH 3 PRINT ADD PRINT');
// 5
// 3
// 8

minilang('5 PUSH POP PRINT');
// 5

minilang('3 PUSH 4 PUSH 5 PUSH PRINT ADD PRINT POP PRINT ADD PRINT');
// 5
// 10
// 4
// 7

minilang('3 PUSH PUSH 7 DIV MULT PRINT');
// 6

minilang('4 PUSH PUSH 7 REMAINDER MULT PRINT');
// 12

minilang('-3 PUSH 5 SUB PRINT');
// 8

minilang('6 PUSH');
// (nothing is printed because the `program` argument has no `PRINT` commands)