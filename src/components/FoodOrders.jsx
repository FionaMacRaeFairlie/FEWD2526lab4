import { useState } from "react";
import { items } from "../data/data.js"
import DisplayFood from "./DisplayFood.jsx"
import OrderContext from "./OrderContext";
import OrderSummary from "./OrderSummary.jsx";

export default function FoodOrders() {
    const [selectedItems, setSelectedItems] = useState([]);

    const setOrderState = (info) => {
        let newState = [...selectedItems, info];
        setSelectedItems(newState);
    }

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-4">
                    Click on an item to add or remove it from your order 
                    <DisplayFood items={items} handleOrder={setOrderState} />
                    Display food
                </div>
                <div>
                     <OrderContext.Provider value={[selectedItems, setSelectedItems]}> 
                    Show selected items
                     <div className="col-4">  <OrderSummary /></div> 
                     <div className="col-4"> </div>
                </OrderContext.Provider> 
                </div>
            </div>
        </div>
    )
}