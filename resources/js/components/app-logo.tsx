
export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-34 items-center justify-center rounded-md">
                <img src="/logo.svg" alt="App Logo" className="size-60 fill-current text-white dark:text-black" />
            </div>
            {/* <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">Admin Portal</span>
            </div> */}
        </>
    );
}
