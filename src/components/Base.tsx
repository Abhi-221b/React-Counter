import { Outlet } from 'react-router'
import Header from './Header/Header'
import Footer from './Footer/Footer'

export default function Base() {

    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}