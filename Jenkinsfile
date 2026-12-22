pipeline {
    agent any
    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout()
    }
    parameters {
        booleanParam(name: 'PUBLISH', defaultValue: false, description: 'Publication Docker Hub autorisee')
    }
    environment {
        IMAGE_NAME = 'douaeee/frontend'
    }
    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    env.IMAGE_REF = "${env.IMAGE_NAME}:${env.BUILD_NUMBER}-${env.GIT_COMMIT}"
                }
            }
        }
        stage('Build et tests') {
            steps {
                sh 'docker build --target build -t "$IMAGE_REF-build" .'
            }
        }
        stage('Artifacts') {
            steps {
                sh '''
                    set -eu
                    mkdir -p artifacts
                    container_id=$(docker create "$IMAGE_REF-build")
                    trap 'docker rm "$container_id" >/dev/null' EXIT
                    docker cp "$container_id:/app/dist/gestion-produits" artifacts/
                    docker cp "$container_id:/app/junit.xml" artifacts/
                    printf '%s\\n' "$IMAGE_REF" > artifacts/image-ref.txt
                '''
                junit 'artifacts/junit.xml'
                archiveArtifacts artifacts: 'artifacts/**/*', fingerprint: true
            }
        }
        stage('Image Docker') {
            steps {
                sh 'docker build -t "$IMAGE_REF" .'
            }
        }
        stage('Publication Docker Hub') {
            when { expression { params.PUBLISH } }
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASSWORD')]) {
                    sh '''
                        set +x
                        export DOCKER_CONFIG="$(mktemp -d)"
                        trap 'docker logout >/dev/null 2>&1 || true; rm -rf "$DOCKER_CONFIG"' EXIT
                        printf '%s' "$DOCKER_PASSWORD" | docker login -u "$DOCKER_USER" --password-stdin
                        docker push "$IMAGE_REF"
                    '''
                }
            }
        }
    }
}
