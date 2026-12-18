import PropTypes from "prop-types"

type StatBadgeProps = {
    label: string,
    value: string | number
}

export default function StatBadge({ label, value }: StatBadgeProps) {

    return (
        <>
            <div className="stat-badge">
                <span>{label}</span>
                <h3>{value}</h3>
            </div>
        </>
    )
}

Object.assign(StatBadge, {
    propTypes: {
        label: PropTypes.string.isRequired,
        value: PropTypes.oneOfType([
            PropTypes.string,
            PropTypes.number
        ]).isRequired
    }
})