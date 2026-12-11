mod awake;
mod migrations;
mod scan;
mod tracks;
mod utils;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations("sqlite:albumz.db", migrations::get_migrations())
                .build(),
        )
        .manage(awake::AwakeState::default())
        .invoke_handler(tauri::generate_handler![
            utils::allow_music_path,
            awake::set_keep_awake,
            scan::scan_library,
            utils::clear_covers,
            tracks::list_tracks,
            utils::get_db_path
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
