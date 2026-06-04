import {logoutAction} from "@/app/actions/logout";

export default function LogoutButton() {
    return (
        <div>
            <form action={logoutAction}>
                <button type="submit">Logout</button>
            </form>
        </div>
    )
}
