interface ActionButtonProps {
	onClick: () => void;
	loading?: boolean;
	children: React.ReactNode;
	variant?: 'primary' | 'secondary';
}

export default function ActionButton({ onClick, loading = false, children, variant = 'primary' }: ActionButtonProps) {
	return (
		<button
			onClick={onClick}
			disabled={loading}
			className={`px-4 py-2 rounded ... ${loading ? 'opacity-50' : ''}`}
		>
			{loading ? 'Loading...' : children}
		</button>
	)
}