class Student{
    constructor(name,subject,score){
        this.name = name;
        this.subject = subject;
        this.score = score;
    }

    sebutkanNama(){
        console.log(this.name)
    }
    sebutkanSubject(){
        console.log(this.subject)
    }
}
let dhika = new Student("dhika",["english"])
console.log(dhika);

dhika.sebutkanNama();
dhika.sebutkanSubject();

 