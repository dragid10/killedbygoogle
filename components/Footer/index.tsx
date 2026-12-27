const Footer = () => (
    <footer className="bg-footer-bg text-footer-text mt-10 py-[50px] text-base [&_img]:filter-none">
        <div className="mx-auto w-[38em] max-w-[90%] text-center [&>div_p]:my-4 [&>div_p]:leading-[1.75]">
            <div className="flex items-center justify-center pb-5">
                <div className="mr-[10px] size-16">
                    <img height="60px" width="60px" src="/tombstone-alt.svg" alt="Tombstone" />
                </div>
                <div className="text-footer-text whitespace-nowrap text-[2.25em] font-thin min-[701px]:text-[2.75rem]">Killed by Maddy</div>
            </div>
            <div>
                <p>
                    A graveyard for the foods, products and stores Maddy loved and lost.
                </p>
                <p className="text-[0.75em]">
                    Based on{' '}
                    <a href="https://killedbygoogle.com" target="_blank" rel="noopener noreferrer">
                        Killed by Google
                    </a>{' '}
                    by{' '}
                    <a href="https://codyogden.com" target="_blank" rel="noopener noreferrer">
                        Cody Ogden
                    </a>
                    , used under the{' '}
                    <a
                        href="https://github.com/codyogden/killedbygoogle/blob/main/LICENSE"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        MIT license
                    </a>
                    .
                </p>
                <p className="text-[0.75em]">
                    <a
                        href="https://commons.wikimedia.org/wiki/File:Tim_Curry_cropped.jpg"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Tim Curry photo
                    </a>{' '}
                    by Alan Light, cropped, used under{' '}
                    <a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer">
                        CC BY 2.0
                    </a>
                    .
                </p>
            </div>
        </div>
    </footer>
);

export default Footer;
