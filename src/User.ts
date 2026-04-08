class User{
name: string;
id: number;
email:string;
private password:string;
protected phone:number;
age:number;
 
constructor(

 id:number,name:string, email:string, password:string, phone:number, age:number){
    this.name = name;
    this.id = id;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.age = age;


    if(age >= 18 && age <= 60){
    this.age = age;
    }
    else{
throw new Error("Age must be between 18 and 60");
    }
}


public displayinfo() : void {
    console.log("User Info");
    console.log("Name: " + this.name);
    console.log("ID: " + this.id);
    console.log("Email: " + this.email);
    console.log("Phone: " + this.phone);
    console.log("Age: " + this.age);
}

}


// const user1 = new User(
//   "Dalia",
//   1,
//   "dalia@gmail.com",
//   "123456",
//   1234567890,
//   25
// );

// user1.displayinfo();









// ==============================================================================





class Admin extends User{
    constructor(
        id:number, name:string, email:string, password:string, phone:number, age:number)
        {

        super( id,name,  email, password, phone, age);
    }       
  public manageNotes(notebook: NoteBook): void {
    console.log("Admin is managing notes...");
    notebook.showNotes();
  }
}


// ==============================================================================



class Note {
  public id: number;
  public title: string;
  public content: string;
  public userId: number; // reference

  constructor(id: number, title: string, content: string, userId: number) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.userId = userId;
  }

  public preview(): string {
    return this.content.substring(0, 20) + "...";
  }
}




// ===================================================================================

class NoteBook {
  private notes: Note[] = []; // composition

  public addNote(note: Note): void {
    this.notes.push(note);
    console.log("Note added");
  }

  public removeNote(noteId: number): void {
    this.notes = this.notes.filter(n => n.id !== noteId);
    console.log("Note removed");
  }

  public showNotes(): void {
    this.notes.forEach(note => {
      console.log(`Title: ${note.title}`);
      console.log(`Preview: ${note.preview()}`);
    });
  }
}



// ==========================================

const user1 = new User(1, "Dalia", "d@mail.com", "123", 101010, 25);

const note1 = new Note(1, "Note 1", "This is my first note content", user1.id);
const note2 = new Note(2, "Note 2", "This is another note content", user1.id);

const notebook = new NoteBook();

notebook.addNote(note1);
notebook.addNote(note2);

notebook.showNotes();

const admin = new Admin(2, "Admin", "a@mail.com", "123", 202020, 30);
admin.manageNotes(notebook);



// ==================================================================================================



class Userr {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  protected phone: number;
  private age: number;

  // aggregation
  public notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: number,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;

    if (age >= 18 && age <= 60) {
      this.age = age;
    } else {
      throw new Error("Age must be between 18 and 60");
    }
  }

  public addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }
}









// ===================================================================================
class Notee {
  public id: number;
  public title: string;
  public content: string;
  public author: Userr; // association

  constructor(id: number, title: string, content: string, author: Userr) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
  }

  public preview(): string {
    return this.content.substring(0, 20) + "...";
  }
}






// ===================================================================================


class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(item: T): void {
    this.items = this.items.filter(i => i !== item);
  }

  public getAllItems(): T[] {
    return this.items;
  }
}





// ====================================================================================
const userStorage = new Storage<Userr>();
const noteStorage = new Storage<Notee>();

const user122 = new Userr(1, "Dalia", "d@mail.com", "123", 101010, 25);

userStorage.addItem(user122);

const note122 = new Notee(1, "Test", "Hello world content", user122);
noteStorage.addItem(note122);

console.log(userStorage.getAllItems());
console.log(noteStorage.getAllItems());







// ===============================