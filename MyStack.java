public class MyStack<T>{
    
    // declare some data for class Stack
    int maxSize;    // must know max size of stack
    int top;        // declare pointer position
    T arr[];        // create array of type T to contain T data
    
    // declare constructor that carries int argument
    public MyStack(int n){
        this.maxSize = n;
        this.top = 0;
        this.arr = (T[]) new Object[maxSize];     // make the array generics so it can contain any type of data
    }
    
    // build method isEmpty() which is a boolean type (yes/no)
    public boolean isEmpty(){
        if (top == 0){        
            return true;
        }
        else{
            return false;
        }
    }    
    
    public void push(T str){        // push process data, so must make it generic
    
        if (top < maxSize){         // LOGIC: only push data when stack in not full
            arr[top] = str;
            top++;
        }
        else{
            System.out.println("Stack is full...");
        }


        // where pointer position is, pointer will push only string value (see line 31)
        // before leaving push method, make sure pointer goes up by 1 spot
    }
    
    public void pushMany (String multipleStr){
        String [] tempStr = multipleStr.split(" ");
    
        for (int i=0; i<tempStr.length; i++){
            push((T) tempStr[i]);
        }
    }
    
    
    // build method pop()
    // LOGIC: cannot pop when stack is empty!
    public T pop(){
        if(isEmpty()){
            System.out.println("You cannot pop when stack is empty!!!");
            return null;
        }
        else{
            T temp = peek();    // check if you need to add (T) before peek();
            top--;
            arr[top] = null;
            return temp;
        }    
    }
    
    // build method peek() to check last element pushed to the stack
    // LOGIC: return [top-1]
    public T peek(){
        if (!isEmpty()){
            return arr[top-1];
        }
        else{
            return null;
        }
    }
    
    
    // build method to display()
    public void display(){
        System.out.println("---------------------------");
        for (int i=0; i<top; i++){
            System.out.println("[" + i + "]: " + arr[i]);
        }
        System.out.println("----------------------");
    }
    
    public void displayRev(){
        System.out.println("---------------------------");
        for (int i=top-1; i>=0; i--){
            System.out.println("[" + i + "]: " + arr[i]);
        }
        System.out.println("----------------------");
    }

}
