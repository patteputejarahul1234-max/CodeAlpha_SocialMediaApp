function Navbar({ setPage }) {
return (
    <div
    style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "25px 40px",
        backgroundColor: "#1e293b",
        color: "white",
        boxShadow: "0px 2px 10px rgba(0,0,0,0.3)",
    }}
    >
    <h2
        style={{
            fontSize: "30px",
        }}
    >
        CodeAlpha Social Media
    </h2>
    <div
        style={{
            display: "flex",
            gap: "30px",
        }}
    >
        <h3
        style={{
            cursor: "pointer",
        }}
            onClick={() => setPage("home")}
        >
            Home
        </h3>
        <h3
        style={{
            cursor: "pointer",
        }}
            onClick={() => setPage("login")}
        >
            Login
        </h3>
    </div>
    </div>
);
}
export default Navbar;