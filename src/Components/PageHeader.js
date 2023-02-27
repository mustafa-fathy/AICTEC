let PageHeader = (props)=> {
    return (
        <div className="pageheader d-flex justify-content-center align-items-center mb-5">
            <div>
                <h2>{props.Head}</h2>
            </div>
        </div>
    )
};
export default PageHeader;