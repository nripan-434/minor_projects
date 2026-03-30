import './Aside.css'
import Button from './Button'
import Counter from './Counter'

const Aside=({count,increment,decrement})=>{
    return <div>
        <div className="asidecontainer">
        <div className="aside">
        <h1>aside</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro quis eum dolor at esse vel quo, temporibus unde, soluta numquam suscipit, blanditiis natus voluptas facere dignissimos magnam nobis explicabo voluptate.</p>
         <Button text={'register'} />
         <Counter count={count} increment={increment} decrement={decrement}/>
        </div>
        
         <div className="main">
        <h1>Main section</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum voluptatem, at soluta cupiditate inventore, adipisci necessitatibus corrupti id velit saepe pariatur? Quos provident velit necessitatibus recusandae assumenda consequatur nemo repellendus.</p>
        <Button text={'login'}/>
    </div>
    </div>


    </div>
}


export default Aside


