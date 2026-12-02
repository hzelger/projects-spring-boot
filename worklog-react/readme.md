
# Create project
```sh
npm create vite@latest worklog-react -- --template react-ts
```

# Install and run
```sh
cd worklog-react
npm install
npm run dev
```

## Install code generator
```sh
npm install oazapfts
```

# Generate client proxy
Run `mvn verify` from the project root to export the API spec, then run this command from `worklog-react`.

```sh
npm run generate-proxy
```
