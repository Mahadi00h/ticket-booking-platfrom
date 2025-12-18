import { NavLink } from 'react-router-dom';
import { useAuth } from '../../../hooks';
import { vendorSidebarLinks } from '../../../data';
import { Avatar } from '../../common';

const VendorSidebar = () => {
	const { user, dbUser } = useAuth();

	return (
		<aside className="w-64 bg-base-100 border-r border-base-300 h-full p-4">
			<div className="flex items-center gap-3 mb-4">
				<Avatar
					src={user?.photoURL || dbUser?.photoURL}
					name={user?.displayName || dbUser?.name}
					size="md"
				/>
				<div>
					<p className="text-sm font-medium truncate">{user?.displayName || dbUser?.name}</p>
					<span className="text-xs inline-block px-2 py-0.5 bg-primary/10 text-primary rounded-full capitalize">
						{dbUser?.role || 'vendor'}
					</span>
				</div>
			</div>

			<nav>
				<ul className="space-y-1">
					{vendorSidebarLinks.map((link) => (
						<li key={link.id}>
							<NavLink
								to={link.path}
								className={({ isActive }) =>
									`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
										isActive
											? 'bg-primary text-white shadow-md'
											: 'text-base-content/70 hover:text-base-content hover:bg-base-200'
									}`
								}
							>
								<link.icon className="w-5 h-5" />
								{link.name}
							</NavLink>
						</li>
					))}
				</ul>
			</nav>
		</aside>
	);
};

export default VendorSidebar;

