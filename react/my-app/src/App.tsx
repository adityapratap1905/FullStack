import './App.css';
import MyComponent  from './Button';
import UserProfile from './UserProfile';

function App() {
  let isLoggedIn=false;
  let conent;
  if(isLoggedIn){
    let obj
  }
    return (
    <>
      <MyComponent btntype={"submit"} btnText="click"/>
      <MyComponent btntype={"button"} btnText="click"/>
      {/* <MyComponent btnText="click"/> */}

    </>
  );
}

export default App;