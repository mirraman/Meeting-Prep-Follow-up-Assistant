interface ActionButtonProps {
	onClick: () => void;
	loading?: boolean;
	children: React.ReactNode;
	variant?: 'primary' | 'secondary';
}

export default function ActionButton({ onClick, loading = false, children, variant = 'primary' }: ActionButtonProps) {
	const buttonText = typeof children === 'string' ? children : 'Button';
	
	return (
		<button
			onClick={onClick}
			disabled={loading}
			aria-label={loading ? `Loading ${buttonText}` : buttonText}
			aria-busy={loading}
			className={`px-4 py-2 rounded-md font-medium transition-colors ${
				variant === 'primary'
					? 'bg-blue-600 text-white hover:bg-blue-700'
					: 'bg-gray-200 text-gray-800 hover:bg-gray-300'
			} ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
		>
			{loading ? 'Loading...' : children}
		</button>
	)
}