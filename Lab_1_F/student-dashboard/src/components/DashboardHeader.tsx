import PropTypes from "prop-types"

type DashboardHeaderProps = {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: DashboardHeaderProps) {

    return (
        <>
            <header className="dashboard-header">

                <div className="header-content">

                    <h1>{title}</h1>
                    <p>{tagline}</p>

                </div>

                <nav>
                    <a href="#">Dashboard</a>
                    <a href="#students">Students</a>
                    <a href="#statistics">Statistics</a>
                </nav>

            </header>
        </>
    )
}

Object.assign(DashboardHeader, {
    propTypes: {
        title: PropTypes.string.isRequired,
        tagline: PropTypes.string.isRequired
    }
})