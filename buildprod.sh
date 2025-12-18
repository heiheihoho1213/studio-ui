echo "build sui"
cd /$CI_PROJECT_NAMESPACE/$CI_PROJECT_NAME
cp -r /usr/src/app/node_modules /managability/studio-ui/node_modules
{
  npm run build:sui &&
  npm run build:doc &&
  if [ -n "$GITLAB_TOKEN" ] && [ -n "$GITLAB_URL" ]; then
    curl --header "Content-Type:application/json" --request POST --data '{"body":":heavy_check_mark: Build SUCCESS"}' ${GITLAB_URL}/api/v4/projects/$CI_MERGE_REQUEST_PROJECT_ID/merge_requests/$CI_MERGE_REQUEST_IID/notes?private_token=${GITLAB_TOKEN}
  fi
} || {
  if [ -n "$GITLAB_TOKEN" ] && [ -n "$GITLAB_URL" ]; then
    curl --header "Content-Type:application/json" --request POST --data '{"body":":x: Build FAILURE"}' ${GITLAB_URL}/api/v4/projects/$CI_MERGE_REQUEST_PROJECT_ID/merge_requests/$CI_MERGE_REQUEST_IID/notes?private_token=${GITLAB_TOKEN}
  fi
  exit 1
}
