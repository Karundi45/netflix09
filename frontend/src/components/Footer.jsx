const Footer = () => {
	return (
		<footer className='py-6 md:px-8 md:py-0 bg-black text-white border-t border-gray-800'>
			<div className='flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row'>
				<p className='text-balance text-center text-sm leading-loose text-muted-foreground md:text-left'>
					visit us on instagram {" "}
					<a
						href='https://www.instagram.com/karundi_19/'
						target='_blank'
						className='font-medium underline underline-offset-4'
					>
						instagram
					</a>
					. check on as {" "}
					<a
						href='https://www.instagram.com/karundi_19/'
						target='_blank'
						rel='noreferrer'
						className='font-medium underline underline-offset-4'
					>
						plofile
					</a>
					. &copy; 2024 netflix clone, inc. All rights reserved.
				</p>
			</div>
		</footer>
	);
};
export default Footer;
