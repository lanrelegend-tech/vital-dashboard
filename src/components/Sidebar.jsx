import React from "react";
import { RxDashboard } from "react-icons/rx";
import { GoProjectRoadmap } from "react-icons/go";
import { FaTasks } from "react-icons/fa";
import {MdCalandarMonth} from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { SiLogitechg } from "react-icons/si";

function Sidebar() {
    return(
        <div className="sidebar">
            <h2>
              <SiLogitechg/>  optimum
                </h2>

            <ul>
                <li><RxDashboard/>Dashboard</li>
                <li>rojects</li>
                <li>asks</li>
                <li><MdCalandarMonth/>Calender</li>
                <li><IoSettingsOutline/>Settings</li>
            </ul>
            <h3><IoMdHelpCircleOutline/></h3>

        </div>
    )
}
export default Sidebar;