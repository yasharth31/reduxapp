import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { actioncreator } from './state/index'
import { bindActionCreators } from 'redux';


function Shop() {
    const balance = useSelector((state) => state.amount);
    const dispatch = useDispatch();
    const {withdrawmoney,depositmoney} = bindActionCreators(actioncreator , dispatch)
  return (
    <div className='container'>
        <h2> Deposit/Withdraw money</h2>
      <button className='btn btn-primary mx-2' onClick={()=>{withdrawmoney(100)}}> - </button>
      Update Balance ({balance})
      <button className='btn btn-primary mx-2'onClick={()=>{depositmoney(100)}}> + </button>
    </div>
  )
}

export default Shop
