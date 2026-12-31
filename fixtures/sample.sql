SELECT id, name, theme_type
FROM vscode_themes
WHERE theme_type = 'dark'
ORDER BY installs DESC;
