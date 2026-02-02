import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../react.svg'
import ArrowDown from '../icons/arrow_down.svg'

const Navbar = () => {

    return (
        <div className="navbar-container">
            <div className="brand-logo">
                <img src={logo} alt="" />
            </div>
            <div className="nav-links">

                <Link to="/" className='nav-link'>Inicio</Link>

                {/* Dropdown menu */}
                <div className="dropdown-content">
                    <div className="dropdown-toggle-container">
                        <input
                            className="dropdown-toggle"
                            type="checkbox"
                            id="dropdown-toggle"
                            name='toggle'>
                        </input>
                        <label 
                            htmlFor="dropdown-toggle"
                            className="dropdown-label">
                            Tienda
                            <img src={ArrowDown} alt=""  className='arrow'/>
                        </label>
                    </div>

                    <div className="dropdown-menu">
                        <Link to={'/tienda#cat1'} className='menu-item'>Tienda 1</Link>
                        <Link to={'/tienda#cat2'} className='menu-item'>Tienda 2</Link>
                        <Link to={'/tienda#cat3'} className='menu-item'>Tienda 3</Link>
                        <Link to={'/tienda#cat4'} className='menu-item'>Tienda 4</Link>
                    </div>
                </div>

                <Link to={'/nosotros'} className='nav-link'>Contáctanos</Link>
            </div>
        </div>
    )
}

export default Navbar
