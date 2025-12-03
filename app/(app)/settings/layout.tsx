import SettingsLayout from "../../../components/settings/SettingsLayout";

export default function Template({children}: { children: React.ReactNode }) {
    return (
        <SettingsLayout>
            {children}
        </SettingsLayout>
    );
}