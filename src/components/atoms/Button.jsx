
const Button = ({children, onClick, className, Disabled}) => {
    return <button onClick={onClick} disabled={Disabled} className={`bg-blue-600 h-[48px] text-white rounded-[6px] ${className}`}>{children}</button>
}

export default Button