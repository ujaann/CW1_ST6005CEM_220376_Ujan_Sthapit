export const validateEmail= (email:string):boolean => {
    const regex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/gm;
    return regex.test(email);
}

export const getInitials =(name:string):string => {
    const words=name.split(" ");
    let initials="";
    for (let i = 0; i < Math.min(words.length,2); i++) {
        
        
        initials+=words[i][0];
        // first words first letter
    }
    return initials.toUpperCase();   
}