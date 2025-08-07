import React from "react";
import ReactDom from "react-dom";
class App extends React.Component
{
  constructor()
  {
    super();
    this.state={
      bname:"",

      bookstore:[]


    }
  }
  bookname=(e)=>{
    this.setState({bname:e.target.value})

  }
  Addbook=(e)=>{
    this.setState({bookstore:[...this.state.bookstore,this.state.bname]});
   

  }
  render(){

      return<>
      <div className="container">
        
                <h1>BOOKLIST APP</h1>
        <input type="text"  name="name" value={this.state.bname} className="book" onChange={(e)=>this.bookname(e)} />
        <br/> <br/>

        <input type="button" name="sub" value="ADD BOOK" onClick={(e)=>this.Addbook(e)}/>

</div>

    <div className="showbook">
      <h1>My Book Collection</h1>
      <br/><br/><br/> 
      <table className="mydata" >
        <tr><th>SR.NO </th><th>BOOKLIST</th></tr>
        {
          this.state.bookstore.map((item,index)=>(

              <tr><td>{index+1}</td><td>{item}</td></tr>
              
          ))
        }

      </table>
    </div>
    </>

  }

}

export default App;
