import { Link } from "react-router-dom";

export default function Navbar() {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="navbar bg-dark text-white p-2">
            <Link className="text-white me-3" to="/home">Home </Link>

            {user?.role === "USER" && (
                <>
                    <Link className="text-white me-3" to="/vehicles">Xe</Link>
                    <Link className="text-white me-3" to="/vehicles/add">Thêm xe</Link>
                    <Link className="text-white me-3" to="/booking">Booking</Link>
                </>
            )}

            {user?.role === "STAFF" && (
                <>
                    <Link className="text-white me-3" to="/staff/bookings">STAFF</Link>
                    <Link className="btn btn-warning me-2" to="/staff/bookings">Lịch hẹn</Link>

                    <Link className="btn btn-outline-warning me-2" to="/staff/result">
                        Kết quả
                    </Link>
                </>

            )}

            {user?.role === "ADMIN" && (
                <>
                    <Link className="text-white me-3" to="/admin">ADMIN</Link>

                    <Link className="btn btn-danger me-2" to="/admin">
                        Dashboard
                    </Link>

                    <Link className="btn btn-outline-danger me-2" to="/admin/users">
                        Users
                    </Link>

                    <Link className="btn btn-outline-danger me-2" to="/admin/vehicles">
                        Vehicles
                    </Link>
                </>
            )}
        </div>
    );
}